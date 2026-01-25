import { fetch } from "expo/fetch";
import { Buffer } from "buffer";
import { FileSystemUploadType, uploadAsync } from "expo-file-system/legacy";

type CvResult = {
	label: string;
	score: number;
};

export const useHuggingFace = (HF_TOKEN: string) => {
	const submitImageToModel = async (fileUri: string): Promise<CvResult[]> => {
		const r = await uploadAsync(
			"https://wn49ijnvb1hqc677.us-east-1.aws.endpoints.huggingface.cloud",
			fileUri,
			{
				headers: {
					Authorization: `Bearer ${HF_TOKEN}`,
					"Content-Type": "image/jpeg",
				},
				fieldName: "file",
				httpMethod: "POST",
				uploadType: FileSystemUploadType.BINARY_CONTENT,
			},
		);

		return JSON.parse(r.body) as CvResult[];
	};

	return { submitImageToModel };
};
