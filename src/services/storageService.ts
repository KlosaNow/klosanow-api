import {
	S3Client,
	HeadObjectCommand,
	PutObjectCommand,
	DeleteObjectCommand,
	ObjectCannedACL,
} from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from "uuid";
import mime from "mime";

import {
	STORAGE_ENDPOINT,
	STORAGE_REGION,
	STORAGE_BUCKET,
	STORAGE_ACCESS_KEY_ID,
	STORAGE_SECRET_ACCESS_KEY,
	STORAGE_PUBLIC_URL,
	STORAGE_FORCE_PATH_STYLE,
	STORAGE_OBJECT_ACL,
} from "../utils/config";

// Works with any S3-compatible provider; the provider is chosen by env alone
const client = new S3Client({
	endpoint: STORAGE_ENDPOINT,
	region: STORAGE_REGION,
	forcePathStyle: STORAGE_FORCE_PATH_STYLE,
	credentials: {
		accessKeyId: STORAGE_ACCESS_KEY_ID!,
		secretAccessKey: STORAGE_SECRET_ACCESS_KEY!,
	},
	// Several S3-compatible providers reject the SDK's default checksums
	requestChecksumCalculation: "WHEN_REQUIRED",
	responseChecksumValidation: "WHEN_REQUIRED",
});

export const getFileSize = async (filename: string): Promise<number> => {
	const { ContentLength } = await client.send(
		new HeadObjectCommand({ Bucket: STORAGE_BUCKET, Key: filename })
	);
	return ContentLength!;
};

export const uploadFile = async (file: Express.Multer.File): Promise<any> => {
	const fileExtension = file.originalname.split(".").pop();
	const filename = `${uuidv4()}.${fileExtension}`;
	const contentType =
		fileExtension === "webm"
			? "video/webm"
			: mime.lookup(filename, "application/octet-stream");

	await client.send(
		new PutObjectCommand({
			Bucket: STORAGE_BUCKET,
			Key: filename,
			Body: file.buffer,
			ACL: STORAGE_OBJECT_ACL as ObjectCannedACL | undefined,
			ContentType: contentType,
		})
	);

	const fileSize = Buffer.byteLength(file.buffer.toString(), "utf8");
	const url = `${STORAGE_PUBLIC_URL}/${filename}`;
	return { url, size: fileSize };
};

// Deletes one object per request because batch delete requires a checksum
// that not every provider accepts
export const deleteFiles = async (files: string[]): Promise<void> => {
	await Promise.all(
		files.map((file) =>
			client.send(
				new DeleteObjectCommand({ Bucket: STORAGE_BUCKET, Key: file })
			)
		)
	);
};
