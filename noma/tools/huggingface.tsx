import { InferenceClient } from "@huggingface/inference";
import { ImageClassificationOutput } from "@huggingface/tasks";

export const useHuggingFace = (HF_TOKEN: string) => {
	const client = new InferenceClient(HF_TOKEN);

	const submitImageToModel = async (
		data: ArrayBuffer,
	): Promise<ImageClassificationOutput> => {
		const output = await client.imageClassification({
			data: data,
			model: "Anwarkh1/Skin_Cancer-Image_Classification",
			provider: "hf-inference",
		});

		return output;
	};

	return { submitImageToModel };
};
