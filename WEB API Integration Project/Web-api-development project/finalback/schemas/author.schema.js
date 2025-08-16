module.exports = {
    "$schema": "http://json-schema.org/draft-04/schema#",
    "id": "/author",
    "title": "Author",
    "description": "Author Was Here",
    "type": "object",

    "properties":{
        "first_name": {
            "description": "Author First name",
            "type": "string"
        },
        "last_name": {
            "description": "Author Last Name",
            "type": "string"
        },
        "biography": {
            "description": "Author Biography",
            "type": "string"
        },
        "author_id": {
            "description": "ID of the book Author",
            "type": "integer",
            "minimum": 0
        },
    },
    "required": ["first_name", "last_name", "biography"]
}