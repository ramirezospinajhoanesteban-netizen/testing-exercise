const ProductService = require('../src/productService');

// Mock del repositorio
const mockRepo = {
    findAll: jest.fn(),
    findById: jest.fn(),
    save: jest.fn(),
};

describe('ProductService', () => {
    let service;

    beforeEach(() => {
        jest.clearAllMocks();
        service = new ProductService(mockRepo);
    });

    // =========================
    // getById()
    // =========================
    describe('getById()', () => {

        it('devuelve el producto cuando existe', async () => {

            mockRepo.findById.mockResolvedValue({
                id: 1,
                name: 'Laptop',
                price: 3000
            });

            const product = await service.getById(1);

            expect(product.name).toBe('Laptop');

            expect(mockRepo.findById)
                .toHaveBeenCalledWith(1);

            expect(mockRepo.findById)
                .toHaveBeenCalledTimes(1);
        });

        it('lanza error si no existe', async () => {

            mockRepo.findById.mockResolvedValue(null);

            await expect(
                service.getById(99)
            ).rejects.toThrow('Producto 99 no encontrado.');
        });

    });

    // =========================
    // getByCategory()
    // =========================
    describe('getByCategory()', () => {

        it('devuelve solo productos de esa categoría', async () => {

            mockRepo.findAll.mockResolvedValue([
                { id: 1, name: 'Laptop', category: 'Tecnología' },
                { id: 2, name: 'Mouse', category: 'Tecnología' },
                { id: 3, name: 'Silla', category: 'Hogar' },
            ]);

            const result = await service.getByCategory('Tecnología');

            expect(result).toHaveLength(2);

            expect(
                result.every(p => p.category === 'Tecnología')
            ).toBe(true);
        });

        it('devuelve array vacío si no hay productos', async () => {

            mockRepo.findAll.mockResolvedValue([
                { id: 1, name: 'Laptop', category: 'Tecnología' },
            ]);

            const result = await service.getByCategory('Ropa');

            expect(result).toEqual([]);
        });

    });

    // =========================
    // searchByName()
    // =========================
    describe('searchByName()', () => {

        it('encuentra productos por nombre', async () => {

            mockRepo.findAll.mockResolvedValue([
                { id: 1, name: 'Laptop Gamer' },
                { id: 2, name: 'Mouse Gamer' },
                { id: 3, name: 'Silla Oficina' },
            ]);

            const result = await service.searchByName('Gamer');

            expect(result).toHaveLength(2);
        });

        it('la búsqueda es case-insensitive', async () => {

            mockRepo.findAll.mockResolvedValue([
                { id: 1, name: 'Laptop Gamer' },
            ]);

            const result = await service.searchByName('laptop');

            expect(result).toHaveLength(1);
        });

        it('lanza error si query está vacío', async () => {

            await expect(
                service.searchByName('')
            ).rejects.toThrow('La búsqueda no puede estar vacía.');
        });

    });

    // =========================
    // create()
    // =========================
    describe('create()', () => {

        it('guarda producto válido', async () => {

            const productData = {
                name: 'Teclado',
                price: 150
            };

            mockRepo.save.mockResolvedValue({
                id: 1,
                ...productData
            });

            const result = await service.create(productData);

            expect(result.name).toBe('Teclado');

            expect(mockRepo.save)
                .toHaveBeenCalledWith(productData);

            expect(mockRepo.save)
                .toHaveBeenCalledTimes(1);
        });

        it('lanza error si el precio es negativo', async () => {

            await expect(
                service.create({
                    name: 'Mouse',
                    price: -10
                })
            ).rejects.toThrow('El precio debe ser mayor a 0.');
        });

        it('lanza error si falta el nombre', async () => {

            await expect(
                service.create({
                    price: 100
                })
            ).rejects.toThrow('El nombre es obligatorio.');
        });

    });

});