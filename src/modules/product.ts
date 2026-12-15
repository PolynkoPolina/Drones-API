// import { createProductRepository } from "../repositories/product.js";
// import { createProductService } from "../services/product/product.js";
// import { createProductHandlers } from "../transport/handlers/product.js";
// import { createProductRouter } from "../transport/routers/product.js";

// export function createProductModule(db: PostgresClient<Contract>) {
// 	const repository = createProductRepository(db);
// 	const service = createProductService(repository);
// 	return createProductRouter(createProductHandlers(service));
// }