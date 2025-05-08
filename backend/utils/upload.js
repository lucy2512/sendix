import { S3Client } from "@aws-sdk/client-s3";
import multer from "multer";
import multerS3 from "multer-s3";
import dotenv from "dotenv";

dotenv.config();

const s3Client = new S3Client({
    region: process.env.REGION,
    credentials: {
        accessKeyId: process.env.ACCESSKEY,
        secretAccessKey: process.env.SECRETKEY,
    },
});

// console.log(process.env.BUCKET);

const upload = multer({
    storage: multerS3({
        s3: s3Client,
        bucket: process.env.BUCKET,
        // acl: "public-read",
        key: (req, file, cb) => {
            const fileName = `${Date.now()} - ${file.originalname}`;
            cb(null, fileName);
        },
    }),
});

export default upload;
