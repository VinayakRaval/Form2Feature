from flask import (
    Blueprint,
    request,
    jsonify
)

from services.twilio_service import (
    send_phone_otp,
    verify_phone_otp
)

from flask_jwt_extended import (
    create_access_token
)

from models.farmer_model import (
    FarmerModel
)

from utils.password_helper import (
    hash_password,
    check_password
)

from flask_mail import (
    Message
)

from services.token_service import (
    generate_reset_token,
    verify_reset_token
)



from extensions import mail

import random

auth_bp = Blueprint(
    "auth",
    __name__
)

# ======================================
# TEMP OTP STORAGE
# ======================================

otp_storage = {}

# ======================================
# GENERATE OTP
# ======================================

def generate_otp():

    return str(

        random.randint(
            100000,
            999999
        )

    )

# ======================================
# SEND EMAIL OTP
# ======================================

def send_email_otp(
    email,
    otp
):

    msg = Message(

        subject="Farm2Feature OTP Verification",

        recipients=[email]

    )

    msg.body = f"""

Hello Farmer 🌾

Your OTP Code is:

{otp}

This OTP expires in 5 minutes.

- Farm2Feature Team

"""

    mail.send(msg)

# ======================================
# SEND PHONE OTP
# ======================================

@auth_bp.route(
    "/send-phone-otp",
    methods=["POST"]
)
def send_phone_otp_route():

    try:

        data = request.json

        phone = data.get("phone")

        if not phone:

            return jsonify({

                "message":
                "Phone number required"

            }), 400

        result = send_phone_otp(
            phone
        )

        if not result["success"]:

            return jsonify({

                "message":
                result["message"]

            }), 500

        return jsonify({

            "message":
            "Phone OTP sent successfully"

        }), 200

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500
    

# ======================================
# VERIFY PHONE OTP
# ======================================

@auth_bp.route(
    "/verify-phone-otp",
    methods=["POST"]
)
def verify_phone_otp_route():

    try:

        data = request.json

        phone = data.get("phone")

        otp = data.get("otp")

        if not phone or not otp:

            return jsonify({

                "message":
                "Phone and OTP required"

            }), 400

        result = verify_phone_otp(

            phone,
            otp

        )

        if not result["success"]:

            return jsonify({

                "message":
                "Invalid OTP"

            }), 400

        return jsonify({

            "message":
            "Phone verified successfully"

        }), 200

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500
    

# ======================================
# SEND RESET LINK
# ======================================

@auth_bp.route(
    "/send-reset-link",
    methods=["POST"]
)
def send_reset_link():

    try:

        data = request.json

        email = data.get("email")

        if not email:

            return jsonify({

                "message":
                "Email required"

            }), 400

        # Check User

        farmer = FarmerModel.find_by_email(
            email
        )

        if not farmer:

            return jsonify({

                "message":
                "User not found"

            }), 404

        # Generate Token

        token = generate_reset_token(
            email
        )

        # Frontend URL

        reset_link = f"http://localhost:5173/reset-password/{token}"

        # Email Message

        msg = Message(

            subject="Reset Your Password",

            recipients=[email]

        )

        msg.body = f"""

Hello Farmer 🌾

Click this link to reset your password:

{reset_link}

This link expires in 10 minutes.

"""

        mail.send(msg)

        return jsonify({

            "message":
            "Reset link sent to email"

        }), 200

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500
    
# ======================================
# RESET PASSWORD WITH TOKEN
# ======================================

@auth_bp.route(
    "/reset-password/<token>",
    methods=["POST"]
)
def reset_password_token(token):

    try:

        email = verify_reset_token(
            token
        )

        if not email:

            return jsonify({

                "message":
                "Invalid or expired token"

            }), 400

        data = request.json

        new_password = data.get(
            "password"
        )

        if not new_password:

            return jsonify({

                "message":
                "Password required"

            }), 400

        # Hash Password

        hashed_password = hash_password(
            new_password
        )

        # Update Password

        FarmerModel.update_password(

            email,

            hashed_password

        )

        return jsonify({

            "message":
            "Password updated successfully"

        }), 200

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500

    
# ======================================
# SEND OTP ROUTE
# ======================================

@auth_bp.route(
    "/send-email-otp",
    methods=["POST"]
)
def send_otp():

    try:

        data = request.json

        email = data.get("email")

        if not email:

            return jsonify({

                "message":
                "Email is required"

            }), 400

        # Generate OTP

        otp = generate_otp()

        # Save OTP

        otp_storage[email] = otp

        # Send Email

        send_email_otp(
            email,
            otp
        )

        return jsonify({

            "message":
            "OTP sent successfully"

        }), 200

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500

# ======================================
# VERIFY OTP
# ======================================

@auth_bp.route(
    "/verify-email-otp",
    methods=["POST"]
)
def verify_otp():

    try:

        data = request.json

        email = data.get("email")

        otp = data.get("otp")

        saved_otp = otp_storage.get(
            email
        )

        if not saved_otp:

            return jsonify({

                "message":
                "OTP expired"

            }), 400

        if saved_otp != otp:

            return jsonify({

                "message":
                "Invalid OTP"

            }), 400

        return jsonify({

            "message":
            "OTP verified successfully"

        }), 200

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500

# ======================================
# REGISTER
# ======================================

@auth_bp.route(
    "/register",
    methods=["POST"]
)
def register():

    try:

        data = request.json

        # Validation

        required_fields = [

            "name",

            "email",

            "password",

            "phone"

        ]

        for field in required_fields:

            if field not in data or not data[field]:

                return jsonify({

                    "message":
                    f"{field} is required"

                }), 400

        # Existing User

        existing_user = FarmerModel.find_by_email(

            data["email"]

        )

        if existing_user:

            return jsonify({

                "message":
                "Email already exists"

            }), 400

        # Hash Password

        hashed = hash_password(

            data["password"]

        )

        # Farmer Data

        farmer_data = {

            "name":
            data["name"],

            "email":
            data["email"],

            "password":
            hashed,

            "phone":
            data["phone"],

            "location":
            data.get(
                "location",
                ""
            )

        }

        # Save Farmer

        FarmerModel.create_farmer(

            farmer_data

        )

        return jsonify({

            "message":
            "Farmer registered successfully"

        }), 201

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500

# ======================================
# LOGIN
# ======================================

@auth_bp.route(
    "/login",
    methods=["POST"]
)
def login():

    try:

        data = request.json

        # Validation

        if (
            "email" not in data or
            "password" not in data
        ):

            return jsonify({

                "message":
                "Email and password required"

            }), 400

        # Find Farmer

        farmer = FarmerModel.find_by_email(

            data["email"]

        )

        if not farmer:

            return jsonify({

                "message":
                "Invalid email"

            }), 401

        # Password Check

        if not check_password(

            data["password"],

            farmer["password"]

        ):

            return jsonify({

                "message":
                "Invalid password"

            }), 401

        # Create JWT

        token = create_access_token(

            identity=str(
                farmer["_id"]
            )

        )

        return jsonify({

            "token":
            token,

            "user": {

                "name":
                farmer["name"],

                "email":
                farmer["email"],

                "phone":
                farmer["phone"]

            }

        }), 200

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500

# ======================================
# RESET PASSWORD
# ======================================

@auth_bp.route(
    "/reset-password",
    methods=["POST"]
)
def reset_password():

    try:

        data = request.json

        email = data.get("email")

        new_password = data.get(
            "new_password"
        )

        if not email or not new_password:

            return jsonify({

                "message":
                "Email and password required"

            }), 400

        farmer = FarmerModel.find_by_email(
            email
        )

        if not farmer:

            return jsonify({

                "message":
                "User not found"

            }), 404

        # Hash Password

        hashed_password = hash_password(
            new_password
        )

        # Update Password

        FarmerModel.update_password(

            email,

            hashed_password

        )

        return jsonify({

            "message":
            "Password updated successfully"

        }), 200

    except Exception as e:

        return jsonify({

            "message":
            str(e)

        }), 500