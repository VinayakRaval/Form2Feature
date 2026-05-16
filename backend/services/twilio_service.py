from twilio.rest import Client

from flask import current_app

# ======================================
# SEND PHONE OTP
# ======================================

def send_phone_otp(phone):

    try:

        client = Client(

            current_app.config[
                "TWILIO_ACCOUNT_SID"
            ],

            current_app.config[
                "TWILIO_AUTH_TOKEN"
            ]

        )

        verification = client.verify \
            .v2 \
            .services(

                current_app.config[
                    "TWILIO_VERIFY_SERVICE_SID"
                ]

            ) \
            .verifications \
            .create(

                to=phone,

                channel="sms"

            )

        return {

            "success": True,

            "status":
            verification.status

        }

    except Exception as e:

        return {

            "success": False,

            "message":
            str(e)

        }

# ======================================
# VERIFY PHONE OTP
# ======================================

def verify_phone_otp(
    phone,
    otp
):

    try:

        client = Client(

            current_app.config[
                "TWILIO_ACCOUNT_SID"
            ],

            current_app.config[
                "TWILIO_AUTH_TOKEN"
            ]

        )

        verification_check = client.verify \
            .v2 \
            .services(

                current_app.config[
                    "TWILIO_VERIFY_SERVICE_SID"
                ]

            ) \
            .verification_checks \
            .create(

                to=phone,

                code=otp

            )

        return {

            "success":
            verification_check.status == "approved",

            "status":
            verification_check.status

        }

    except Exception as e:

        return {

            "success": False,

            "message":
            str(e)

        }