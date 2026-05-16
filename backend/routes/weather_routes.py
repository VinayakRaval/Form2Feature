from flask import (
    Blueprint,
    jsonify,
    request
)

from services.weather_service import (
    get_weather,
    get_weather_by_location
)

# ---------------------------------------------------
# BLUEPRINT
# ---------------------------------------------------

weather_bp = Blueprint(
    "weather_bp",
    __name__
)

# ---------------------------------------------------
# CITY / VILLAGE WEATHER
# Example:
# /api/weather/Mysore
# /api/weather/Hangal
# ---------------------------------------------------

@weather_bp.route(
    "/<city>",
    methods=["GET"]
)
def weather(city):

    try:

        data = get_weather(city)

        print(data)

        # Weather API Error

        if str(
            data.get("cod")
        ) != "200":

            return jsonify({

                "error": True,

                "message":
                data.get(
                    "message",
                    "Weather not found"
                )

            }), 404

        # Success

        return jsonify(data), 200

    except Exception as e:

        return jsonify({

            "error": True,

            "message": str(e)

        }), 500


# ---------------------------------------------------
# GPS LOCATION WEATHER
# Example:
# /api/weather/location?lat=12.29&lon=76.63
# ---------------------------------------------------

@weather_bp.route(
    "/location",
    methods=["GET"]
)
def location_weather():

    try:

        lat = request.args.get(
            "lat"
        )

        lon = request.args.get(
            "lon"
        )

        # Validation

        if not lat or not lon:

            return jsonify({

                "error": True,

                "message":
                "Latitude and longitude required"

            }), 400

        data = get_weather_by_location(
            lat,
            lon
        )

        print(data)

        # Weather API Error

        if str(
            data.get("cod")
        ) != "200":

            return jsonify({

                "error": True,

                "message":
                data.get(
                    "message",
                    "Location weather failed"
                )

            }), 404

        # Success

        return jsonify(data), 200

    except Exception as e:

        return jsonify({

            "error": True,

            "message": str(e)

        }), 500