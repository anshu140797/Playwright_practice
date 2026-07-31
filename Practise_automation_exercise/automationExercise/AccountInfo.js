import { Basepage } from "./Basepage";

export class AccountInfo extends Basepage{
      constructor(page){
        super(page)
      }

      genderfield = '#id_gender2'
      passwordfield = '#password'
      firstnamefield = '#first_name'
      lastnamefield = '#last_name'
      addressfield = '#address1'
      statefield = '#state'
      cityfield='#city'
      zipcodefield = '#zipcode'
      mobilenumfield='#mobile_number'
      createaccfield= '[data-qa="create-account"]'
      accCreated = '[data-qa="account-created"]'
      continueField = '[data-qa="continue-button"]'
      LogoutLogo = 'a[href="/logout"]'

      async selectgender(){
        await this.page.locator(this.genderfield).check();  
      }
      async selectpassword(password){
        await this.page.locator(this.passwordfield).fill(password);  
      }

      async selectfirstname(firstname){
        await this.page.locator(this.firstnamefield).fill(firstname);  
      }

      async selectlastname(lastname){
        await this.page.locator(this.lastnamefield).fill(lastname);  
      }

      async selectaddress(address){
        await this.page.locator(this.addressfield).fill(address);  
      }

      async selectstate(state){
        await this.page.locator(this.statefield).fill(state);  
      }

      async selectcity(city){
        await this.page.locator(this.cityfield).fill(city);  
      }

      async selectzipcode(zipcode){
        await this.page.locator(this.zipcodefield).fill(zipcode);  
      }

      async selectmobnum(mobile){
        await this.page.locator(this.mobilenumfield).fill(mobile);  
      }

      async clickCreateAcc(){
        await this.page.locator(this.createaccfield).click();
      }
      async isAccCreatePresent(){
        return this.page.locator(this.accCreated).isVisible();
      }

      async selectContinue(){
        await this.page.locator(this.continueField).click();
      }

      async logoutbuttonpresent(){
        return this.page.locator(this.LogoutLogo).isVisible();
      }


}