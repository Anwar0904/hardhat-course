import {network} from 'hardhat';

async function main() {
  const {ethers}=await network.connect();
  const initialValue=42;
  const SimpleStorage=await ethers.deployContract("SimpleStorage", [initialValue]);
  await SimpleStorage.waitForDeployment();
  console.log(`SimpleStorage deployed to ${SimpleStorage.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});