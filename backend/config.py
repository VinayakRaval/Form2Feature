import os

from dotenv import load_dotenv

load_dotenv()

class Config:

    # =====================================
    # DATABASE
    # =====================================

    MONGO_URI = os.getenv(
        "MONGO_URI"
    )

    # =====================================
    # JWT AUTH
    # =====================================

    JWT_SECRET_KEY = os.getenv(
        "JWT_SECRET_KEY"
    )

    JWT_ACCESS_TOKEN_EXPIRES = 86400

    # =====================================
    # WEATHER API
    # =====================================

    WEATHER_API_KEY = os.getenv(
        "WEATHER_API_KEY"
    )

    # =====================================
    # CROP API
    # =====================================

    CROP_API_KEY = os.getenv(
        "CROP_API_KEY"
    )

    # =====================================
    # EMAIL OTP CONFIG
    # =====================================

    MAIL_SERVER = "smtp.gmail.com"

    MAIL_PORT = 587

    MAIL_USE_TLS = True

    MAIL_USERNAME = os.getenv(
        "MAIL_USERNAME"
    )

    MAIL_PASSWORD = os.getenv(
        "MAIL_PASSWORD"
    )

    MAIL_DEFAULT_SENDER = os.getenv(
        "MAIL_USERNAME"
    )

    # =====================================
    # TWILIO SMS OTP
    # =====================================

    TWILIO_ACCOUNT_SID = os.getenv(
        "TWILIO_ACCOUNT_SID"
    )

    TWILIO_AUTH_TOKEN = os.getenv(
        "TWILIO_AUTH_TOKEN"
    )

    TWILIO_PHONE_NUMBER = os.getenv(
        "TWILIO_PHONE_NUMBER"
    )
    TWILIO_VERIFY_SERVICE_SID = os.getenv(
        "TWILIO_VERIFY_SERVICE_SID"
    )

    # =====================================
    # SECURITY
    # =====================================

    SECRET_KEY = os.getenv(
        "SECRET_KEY"
    )

    # =====================================
    # DEBUG MODE
    # =====================================

    DEBUG = True