
import { homepage } from "../store/home"
import { itempage } from "../store/itempage"
import { cartPage } from "../store/cartPage"

export class pageObjectManager{
constructor(page){
    this.page=page;


    this._home = new homepage(page)
    this._item = new itempage(page)
    this._cart = new cartPage(page)
}
 

 get home(){
    return this._home
 }

 get item(){
    return  this._item
 }

 get cart(){
    return this._cart
 }
}
