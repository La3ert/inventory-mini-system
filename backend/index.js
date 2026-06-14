const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

const checkStatus = (quantity) => {
    if (quantity === 0) {
        return 'out_of_stock';
    } else if (quantity >= 1 && quantity <= 5) {
        return 'low_stock';
    } else {
        return `in_stock`;
    }
}

app.use(cors());
app.use(express.json());

app.get('/products', async (req, res) => {
  try {
      const products = await prisma.product.findMany({
          orderBy: { createdAt: 'desc' }
      });
      res.json(products);
  } catch (error) {
      console.error('Error fetching products:', error);
  }
})

app.post('/products', async (req, res) => {
    try{
        const { name, quantity, price, description} = req.body
        const newProduct = await prisma.product.create({
            data: {
                name,
                quantity: Number(quantity),
                price: Number(price),
                description,
                status: checkStatus(quantity)
            }
        })
        res.json(newProduct);
    } catch (error) {
        console.error('Error creating product:', error);
    }
})

app.patch('/products/:id', async (req, res) => {
    try {
        const productId = req.params.id;
        const { name, quantity, price, description } = req.body;

        const updateData = {};

        if (name !== undefined) updateData.name = name;
        if (description !== undefined) updateData.description = description;

        if (price !== undefined) {
            updateData.price = Number(price);
        }

        if (quantity !== undefined) {
            updateData.quantity = Number(quantity);
            updateData.status = checkStatus(Number(quantity));
        }

        const updatedProduct = await prisma.product.update({
            where: { id: productId },
            data: updateData
        });

        res.json(updatedProduct);
    } catch (error) {
        console.error('Error updating product:', error);
    }
});

app.delete('/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.product.delete({
            where: { id }
        })
        res.json({message: 'Product deleted successfully'});
    } catch (error) {
        console.error('Error deleting product:', error);
    }
})

const PORT = 4000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server started on port ${PORT}`);
})