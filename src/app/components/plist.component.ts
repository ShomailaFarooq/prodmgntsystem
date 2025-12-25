import { Component, OnInit } from '@angular/core';
import { Product } from '../Product';
import { ProductService } from '../product.service';

@Component({
  selector: 'plist',
  templateUrl: './plist.component.html',
  styleUrls: ['./plist.component.css']
})
export class PlistComponent implements OnInit {

  prodarr:Product[];
  constructor(private pservice:ProductService){

  } 
  ngOnInit(){
    this.pservice.getProducts().subscribe(response=>{this.prodarr=response;});

  }
}
