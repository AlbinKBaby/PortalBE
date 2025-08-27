
const userController = require('../Controllers/userController')


const express = require('express');


 const router = new express.Router()


    router.post('/items', userController.addItem)
      router.get('/items', userController.getItems)
   router.get('/items/:id', userController.editItems)
  router.put('/items/:id', userController.updateItems)
  router.delete("/items/:id", userController.deleteItem)


    module.exports = router;

