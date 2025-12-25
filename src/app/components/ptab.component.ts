import { Component, OnInit, SimpleChange } from '@angular/core';
import { Product } from '../Product';
import { ProductService } from '../product.service';

@Component({
  selector: 'ptab',
  templateUrl: './ptab.component.html',
  styleUrls: ['./ptab.component.css']
})

export class PtabComponent{
  prodarr:Product[];
  flagvar=false;
  prod:Product;
  auflag:string="";
  constructor(private pservice:ProductService){

  } 
  ngOnInit(){
    this.pservice.getProducts().subscribe(response=>{this.prodarr=response;});

  }
  
  ngOnChanges(changes:SimpleChange){
    console.log("in ngOnChanges of ptab")
    console.log(changes);

  }

  deleteProduct(pid:number){
   // this.pservice.deleteProduct(pid).subscribe(response=>{this.prodarr=response;});
   this.pservice.deleteProduct(pid).subscribe(response=>console.log(response));

  }

  editProduct(p:Product,ch:string){
    this.auflag=ch;
    this.prod=new Product(p.pid,p.pname,p.qty,p.price,p.mfgdate);
    this.flagvar=true;
    console.log("in edit product");
}
  onclick(ch:string){
    this.prod=new Product(0,"",0,0.0,new Date(0));
    this.auflag=ch;
    this.flagvar=true;
  }

}