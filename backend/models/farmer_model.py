from database.mongodb import mongo

class FarmerModel:

    # ======================================
    # CREATE FARMER
    # ======================================

    @staticmethod
    def create_farmer(data):

        return mongo.db.farmers.insert_one(
            data
        )

    # ======================================
    # FIND BY EMAIL
    # ======================================

    @staticmethod
    def find_by_email(email):

        return mongo.db.farmers.find_one({

            "email": email

        })

    # ======================================
    # UPDATE PASSWORD
    # ======================================

    @staticmethod
    def update_password(
        email,
        new_password
    ):

        result = mongo.db.farmers.update_one(

            {
                "email": email
            },

            {
                "$set": {

                    "password":
                    new_password

                }
            }

        )

        return result.modified_count