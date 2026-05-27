class ProductService {
    constructor(productRepository) {
        this.repo = productRepository;
    }

    // Obtener producto por ID
    async getById(id) {
        const product = await this.repo.findById(id);

        if (!product) {
            throw new Error(`Producto ${id} no encontrado.`);
        }

        return product;
    }

    // Filtrar por categoría
    async getByCategory(category) {
        const products = await this.repo.findAll();

        return products.filter(
            product => product.category === category
        );
    }

    // Buscar por nombre
    async searchByName(query) {
        if (!query || query.trim() === '') {
            throw new Error('La búsqueda no puede estar vacía.');
        }

        const products = await this.repo.findAll();

        return products.filter(product =>
            product.name.toLowerCase()
                .includes(query.toLowerCase())
        );
    }

    // Crear producto
    async create(productData) {
        if (!productData.name) {
            throw new Error('El nombre es obligatorio.');
        }

        if (!productData.price || productData.price <= 0) {
            throw new Error('El precio debe ser mayor a 0.');
        }

        return await this.repo.save(productData);
    }
}

module.exports = ProductService;