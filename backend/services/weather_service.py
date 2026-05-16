import requests
import os

from dotenv import load_dotenv

load_dotenv()

# ---------------------------------------------------
# WEATHER API KEY
# ---------------------------------------------------

API_KEY = os.getenv(
    "WEATHER_API_KEY"
)

# ---------------------------------------------------
# CITY / VILLAGE WEATHER
# ---------------------------------------------------

def get_weather(city):

    try:

        # Add India for better village support

        query = f"{city},IN"

        url = (

            "https://api.openweathermap.org/data/2.5/weather"

            f"?q={query}"

            f"&appid={API_KEY}"

            "&units=metric"
        )

        response = requests.get(

            url,

            timeout=15
        )

        data = response.json()

        return data

    except Exception as e:

        return {

            "cod": 500,

            "message": str(e)
        }


# ---------------------------------------------------
# GPS LOCATION WEATHER
# ---------------------------------------------------

def get_weather_by_location(
    lat,
    lon
):

    try:

        url = (

            "https://api.openweathermap.org/data/2.5/weather"

            f"?lat={lat}"

            f"&lon={lon}"

            f"&appid={API_KEY}"

            "&units=metric"
        )

        response = requests.get(

            url,

            timeout=15
        )

        data = response.json()

        return data

    except Exception as e:

        return {

            "cod": 500,

            "message": str(e)
        }