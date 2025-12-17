import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { AddToCartDto } from './dto/cart.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('products')
  getProducts() {
    return this.appService.getProducts();
  }

  @Get('cart')
  getCart() {
    return this.appService.getCart();
  }

  @Post('cart')
  addToCart(@Body() body: AddToCartDto) {
    return this.appService.addToCart(body);
  }

  @Delete('cart/:id')
  removeFromCart(@Param('id', ParseIntPipe) id: number) {
    return this.appService.removeFromCart(id);
  }
}