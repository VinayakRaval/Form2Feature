from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import Config
from database.mongodb import mongo

def create_app():

    app = Flask(__name__)

    app.config.from_object(Config)

    CORS(app)

    mongo.init_app(app)

    JWTManager(app)

    # Import Routes

    from routes.auth_routes import auth_bp
    from routes.weather_routes import weather_bp
    from routes.crop_routes import crop_bp
    from routes.enam_routes import enam_bp
    from extensions import mail
    
    mail.init_app(app)
    # Register Blueprints

    app.register_blueprint(
        auth_bp,
        url_prefix="/api/auth"
    )

    app.register_blueprint(
        weather_bp,
        url_prefix="/api/weather"
    )

    app.register_blueprint(
        crop_bp,
        url_prefix="/api/crops"
    )
    
    app.register_blueprint(
        enam_bp,
        url_prefix="/api/enam"
    )

    return app