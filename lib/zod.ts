import z, { string, coerce, array } from "zod";

export const validationMessages = {
  fileRequired: "Product image is required",
  fileSize: (sizeMB: number) => `Max file size is ${sizeMB}MB`,
  fileType: "Only .jpg, .jpeg, .png, and .webp formats are supported",
};
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];
export const loginFormSchema = z.object({
  email: z.email({ message: "Invalid email Address" }),
  password: z.string({ message: "Password must be a least 8 charachter long" }),
});

export type loginFormSchema = z.infer<typeof loginFormSchema>;

export const productFormSchema = z.object({
  productName: z.string().min(1, { message: "Name at least 6 characters" }),
  productDescription: z
    .string()
    .min(1, { message: "Description at least 6 characters" }),
  category: array(string()).nonempty(),
  productPrice: coerce.number().gt(0),
  stock: coerce.number().gt(0),
  sku: string().min(3),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
