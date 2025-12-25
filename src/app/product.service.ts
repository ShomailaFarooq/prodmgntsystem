import { Injectable } from "@angular/core";
import { Product } from "./Product";
import {HttpClient} from "@angular/common/http";
import { Observable } from "rxjs";
@Injectable()
export class ProductService{

constructor(private httpClient:HttpClient){}
baseurl="http://localhost:8181/product/"
   /*  prodarr=[new Product(1,"chair",23,345,new Date(2018,0,1)),
    new Product(2,"table",23,345,new Date(2020,9,10)),
    new Product(3,"shelf",23,345,new Date(2021,6,18)),
    new Product(4,"shoerack",23,345,new Date(2019,11,1)),
    new Product(5,"wardrobe",23,345,new Date(2011,11,10))];
 */


    getProducts():Observable<Product[]>{
        // return this.prodarr;
        return this.httpClient.get<Product[]>(this.baseurl+"products");
    }

    addProduct(p:Product):Observable<Product>{
        console.log("in service add product");
        console.log(p);
        let s=this.baseurl+"products/"+p.pid;
        console.log(s);
         return this.httpClient.post<Product>(this.baseurl+"products/"+p.pid,p);
         //return this.getProducts();

    }

    deleteProduct(pid:number):Observable<string>{
        console.log("in service delete product");
        console.log(pid);
        let s=this.baseurl+"products/"+pid;
        console.log(s);
        return this.httpClient.delete<string>(this.baseurl+"products/"+pid);
        //.pipe(this.getProducts);
    }

    updateProduct(p:Product){
        console.log("in service add product");
        console.log(p);
        let s=this.baseurl+"products/"+p.pid;
        console.log(s);
         return this.httpClient.put<Product>(this.baseurl+"products/"+p.pid,p);
       
    }

   
}