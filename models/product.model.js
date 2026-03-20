const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
    /*
        O primeiro argumento define os dados (o que vai pro banco),
        enquanto o segundo define opções (como o Mongoose vai se comportar)
    */
    {
        name: {
            type: String,
            required: [true, 'Enter product name']
        },
        quantity: {
            type: Number,
            required: true,
            default: 0
        },
        price: {
            type: Number,
            required: true,
            default: 0
        }
    },
    {
        // timestamps cria dois campos automaticamente, createdAt e updatedAt - quando objeto foi criado e última vez que foi atualizado 
        timestamps: true
    }
);

// após definir o schema definimos o model
const product = mongoose.model('Product', productSchema);

module.exports = { product }