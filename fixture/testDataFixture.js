import { testData } from '../test-data/testData.js';

export const testDataFixture =  async({},use)=>
    {
        await use(testData)
    }

export {testData}