// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract SimpleStorage {
    address public owner;
    uint256 private storedValue;

    error NotOwner(address caller);
    event ValueChanged(uint256 newValue, uint256 oldValue, address indexed changedBy);

  constructor(uint256 _initialValue) {
    owner = msg.sender;
    storedValue = _initialValue;
  }

//set value function
  function setValue(uint256 _newValue) public {
    if(msg.sender != owner) revert NotOwner(msg.sender);
    uint256 oldValue = storedValue;
    storedValue = _newValue;
    emit ValueChanged(_newValue, oldValue, msg.sender);
  }
//get value function
  function getValue()external view returns (uint256) {
     return storedValue;
  }
  
}
