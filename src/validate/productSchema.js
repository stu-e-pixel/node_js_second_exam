const Joi = require('joi');
const joi = require('joi');

class Productschemavalidation{
    static createproduct = joi.object({

    name:joi.string().required().trim().messages({
        "string.required":"Name is required",
        "any.required":"Name is required"
    }),
    description:joi.string().required().min(10).max(1000).trim().messages({
        "string.required":"Description is required",
        "any.required":"description is required",
        "string.min":"you must be required 10 words",
        "string.max":"you not write upto 1000 words"
    }),
    price:joi.number().required().positive().messages({
        "number.base":"price must be number",
        "number.positive":"price must be greater then 0",
        "any.required":"Price must be required"
    }),
    size:joi.array().required().items(Joi.string().trim()).min(1).messages({
        "array.base":"Size must be array",
        "array.min":"size must required 1",
        "any.required":"Size is required"
    }),
    color:joi.array().required().items(Joi.string().trim()).min(1).messages({
        "array.base":"color must be array",
        "number.min":"put minimum 1 color",
        "any.required":"color is required"
    })

})
}

module.exports = Productschemavalidation