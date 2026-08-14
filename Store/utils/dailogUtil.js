import {expect} from '@playwright/test'

export async function acceptDailog(page , expectedMessage) {

    page.once('dialog', async dialog =>{
        console.log(dialog.message());
        expect (dialog.message()).toBe(expectedMessage);
        await dialog.accept()
    })
    
}