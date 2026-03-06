import {expect} from "chai";

import {network} from "hardhat";

const {ethers}=await network.connect();
describe("SimpleStorage", function () {
  async function deployFixture() {
  const [owner, other]= await ethers.getSigners();
  const contract =await ethers.deployContract("SimpleStorage", [42n]);
  await contract.waitForDeployment();
  return {contract, owner, other};
  }
  it("Should store the initialize value",async function() {
    const {contract}= await deployFixture();
    expect(await contract.getValue()).to.equal(42n);
  });

  it("Should set the correct owner",async function(){
    const {contract, owner}=await deployFixture();
    expect(await contract.owner()).to.equal(owner.address);
  });

  it("owner can change the value",async function(){
    const {contract, owner}=await deployFixture();
    await contract.setValue(200n);
    expect(await contract.getValue()).to.equal(200n);
   });

   it("Should emit ValueChanged event",async function(){
    const {contract, owner}=await deployFixture();
    await expect(contract.setValue(300n)).to.emit(contract,"ValueChanged").withArgs(300n,42n,owner.address);
   });

   it("Non-owner cannot change the value",async function(){
    const {contract, other}=await deployFixture();

    await expect(contract.connect(other).setValue(400n)).to.be.revertedWithCustomError(contract,"NotOwner");
   });
})