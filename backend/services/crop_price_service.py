import requests
from flask import current_app

def get_crop_prices(
    state=None,
    district=None,
    commodity=None
):

    try:

        api_key = current_app.config[
            "CROP_API_KEY"
        ]

        url = (
            "https://api.data.gov.in/resource/"
            "35985678-0d79-46b4-9ed6-6f13308a1d24"
        )

        params = {

            "api-key": api_key,

            "format": "json",

            "limit": 100

        }

        # Dynamic Filters

        if state:

            params[
                "filters[State]"
            ] = state

        if district:

            params[
                "filters[District]"
            ] = district

        if commodity:

            params[
                "filters[Commodity]"
            ] = commodity

        headers = {

            "User-Agent":
            "Mozilla/5.0"
        }

        response = requests.get(

            url,

            params=params,

            headers=headers,

            timeout=30
        )

        print(response.url)

        data = response.json()

        print(data)

        return data.get(
            "records",
            []
        )

    except Exception as e:

        print("Crop API Error:", e)

        return []