const clodinary= require("cloudinary").v2;
const {CloudinaryStorage}= require('multer-storage-cloudinary');

// to connect clodinary account
clodinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

// create storage(folder to upload files)
const storage = new CloudinaryStorage({
    cloudinary: clodinary,
    params: {
        folder: 'wanderlust-DEV',
        allowformat: ['png','jpg','jpeg']
    }
});


module.exports ={
    clodinary,
    storage
};