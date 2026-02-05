const COS = require('cos-nodejs-sdk-v5');
const config = require('../config');

const cos = new COS({
  SecretId: config.cos.secretId,
  SecretKey: config.cos.secretKey
});

async function uploadFile(buffer, filename) {
  return new Promise((resolve, reject) => {
    const key = `products/${Date.now()}_${filename}`;
    cos.putObject({
      Bucket: config.cos.bucket,
      Region: config.cos.region,
      Key: key,
      Body: buffer
    }, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(`https://${data.Location}`);
      }
    });
  });
}

async function deleteFile(url) {
  return new Promise((resolve, reject) => {
    const key = url.split('/').pop();
    cos.deleteObject({
      Bucket: config.cos.bucket,
      Region: config.cos.region,
      Key: key
    }, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

module.exports = {
  uploadFile,
  deleteFile
};
