import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Body, Header, Headers, Param, Post, Query, Req, Res } from '@nestjs/common/decorators/http';
import { Request, Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get(":texto")
  getHello(@Req() request, @Param("texto") texto, @Query("numero") numero, @Headers("EjemploHeader") ejemploHeader): string {
    console.log("texto", texto);
    console.log("numero", numero);
    console.log("EjemploHeader", ejemploHeader);
    console.log(request)
    return this.appService.getHello();
  }

  @Post(":texto")
  postHello(@Req() request : Request, @Res() response : Response, @Body() body, @Param("texto") texto, @Query("numero") numero, @Headers("EjemploHeader") ejemploHeader) {
    console.log("texto", texto);
    console.log("numero", numero);
    console.log("EjemploHeader", ejemploHeader);
    console.log("body", body);
    console.log(request.params["texto"])
    console.log(request.query["numero"])
    console.log(request.headers["ejemploheader"])
    console.log(request.body)
    response.appendHeader("PRUEBA", "HEADER_EJEMPLO");
    response.send("<h1>EJEMPLO</h1>");
  }

}
