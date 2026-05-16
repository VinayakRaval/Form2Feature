from flask import Blueprint, jsonify, request

from services.crop_price_service import (
    get_crop_prices
)

crop_bp = Blueprint(
    "crop_bp",
    __name__
)

@crop_bp.route(
    "/prices",
    methods=["GET"]
)
def crop_prices():

    try:

        state = request.args.get(
            "state",
            ""
        )

        district = request.args.get(
            "district",
            ""
        )

        commodity = request.args.get(
            "commodity",
            ""
        )

        # Pass Filters Directly

        data = get_crop_prices(

            state=state,

            district=district,

            commodity=commodity
        )

        return jsonify(data)

    except Exception as e:

        return jsonify({

            "error": True,

            "message": str(e)

        }), 500