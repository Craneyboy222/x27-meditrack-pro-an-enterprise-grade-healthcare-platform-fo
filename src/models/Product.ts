// production-ready for Product model. In the context of the application, the `Product` model
// isn't specified in the schema as part of the initial requirements. However, if a
// `Product` model is needed, it would typically follow this structure:

// import prisma from '../lib/database';

// export async function getProductById(id: number) {
//   return prisma.product.findUnique({
//     where: { id }
//   });
// }

// export async function createProduct(data: any) {
//   return prisma.product.create({
//     data
//   });
// }

// export async function updateProduct(id: number, data: any) {
//   return prisma.product.update({
//     where: { id },
//     data
//   });
// }
