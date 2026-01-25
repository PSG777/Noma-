import { InferenceClient } from "@huggingface/inference";

const client = new InferenceClient(({}).HF_TOKEN);

const data = fs.readFileSync("cats.jpg");

const output = await client.imageClassification({
	data,
	model: "Anwarkh1/Skin_Cancer-Image_Classification",
	provider: "hf-inference",
});

console.log(output);
export {};