from flask import Blueprint, jsonify

from services.enam_scraper import (
    scrape_enam_prices
)

enam_bp = Blueprint(
    "enam",
    __name__
)

@enam_bp.route("/prices")
def get_prices():

    data = scrape_enam_prices()

    return jsonify(data)