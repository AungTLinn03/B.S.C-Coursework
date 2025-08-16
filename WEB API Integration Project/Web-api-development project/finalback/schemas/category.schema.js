module.exports = {
    "$schema": "http://json-schema.org/draft-04/schema#",
    "id": "/category",
    "title": "Category",
    "description": "An Book Category",
    "type": "object",

    "properties":{
        "name": {
            "description": "Category Name",
            "type": "string"
        },
        "category_id": {
            "description": "ID of the book Category",
            "type": "integer",
            "minimum": 0
        },
    },
    "required": ["Name"]
}