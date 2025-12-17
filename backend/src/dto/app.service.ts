import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { AddToCartDto } from './dto/cart.dto';

const prisma = new PrismaClient();

@Injectable()
export class AppService {
  async getProducts() {
    return prisma.product.findMany();
  }

  async getCart() {
    const items = await prisma.cartItem.findMany({
      include: { product: true },
      orderBy: { id: 'asc' }
    });

    // Calculate totals on backend as per requirements
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce(
      (sum, item) => sum + Number(item.product.price) * item.quantity,
      0,
    );

    return { items, totalCount, totalPrice };
  }

  async addToCart(dto: AddToCartDto) {
    const product = await prisma.product.findUnique({
      where: { id: dto.productId },
    });

    if (!product) throw new NotFoundException('Product not found');

    // Check if item exists in cart
    const existingItem = await prisma.cartItem.findUnique({
      where: { productId: dto.productId },
    });

    if (existingItem) {
      return prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + dto.quantity },
      });
    }

    return prisma.cartItem.create({
      data: { productId: dto.productId, quantity: dto.quantity },
    });
  }

  async removeFromCart(id: number) {
    // Check existence
    const item = await prisma.cartItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Cart item not found');

    return prisma.cartItem.delete({ where: { id } });
  }
}