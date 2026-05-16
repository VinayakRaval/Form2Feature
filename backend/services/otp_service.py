import random

from flask_mail import (
    Message
)

from extensions import mail

# Generate OTP

def generate_otp():

    return str(

        random.randint(
            100000,
            999999
        )

    )

# Send Email OTP

def send_email_otp(
    email,
    otp
):

    msg = Message(

        "Farm2Feature OTP Verification",

        recipients=[email]

    )

    msg.body = f"""

Your Farm2Feature OTP Code is:

{otp}

This OTP expires in 5 minutes.

"""

    mail.send(msg)