import { Page } from '@playwright/test';
import { Locator } from '@playwright/test';
class MaterialBasePage {
   public Page: Page;
   public xpathRegisterPage:string;
   public xpathProductPage :string
   public cssTodoPage:string
   public personalNote :Locator;

    constructor(page:Page, xpathRegisterPage:string, xpathProductPage: string, cssTodoPage: string, personalNote: Locator) {
        this.Page = page;
        this.xpathRegisterPage =xpathRegisterPage;
        this.xpathProductPage = xpathProductPage;
        this.cssTodoPage =cssTodoPage;
        this.personalNote = personalNote;
    };
    openMaterialOpen():void{};
    gotoPage(pageName:string){};
}

class RegisterPage extends MaterialBasePage{
    public xpathUsername: string;
    public xpathEmail:string;
    private xpathGenderFemale: string;
    constructor(xpathUsername: string,   xpathEmail:string, xpathGenderFemale: string, page:Page, xpathRegisterPage: string, xpathProductPage:string,cssTodoPage:string,personalNote:Locator  ){
    

        super(page,xpathRegisterPage,xpathProductPage,cssTodoPage,personalNote);
        this.xpathUsername = xpathUsername;
        this.xpathEmail = xpathEmail;
        this.xpathGenderFemale = xpathGenderFemale;
    }
    fillUsername(xpathUsernameNew:string){
        this.xpathUsername = xpathUsernameNew;
    }
    fillEmail(emailAddress:string){
        this.xpathEmail = emailAddress;
    }
    checkGender(gender:string){
        this.xpathGenderFemale= gender;
    }

}
 