## merge-arrays-typescript
A simple TypeScript project that implements a merge function to combine three arrays into one ascending sorted array without using built-in sort functions, with unit tests

## Problem Overview

- Implement the following function:

merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[]

- Given:

collection_1 and collection_2 are sorted from min to max

collection_3 is sorted from max to min

- Goal:

Return a new array sorted in ascending order

- Algorithm Explanation:

Reverse collection_3 to make it ascending
Merge collection_1 and collection_2 using a two-pointer technique
Merge the result with the reversed collection_3
Compare values step by step and push the smaller one into the result array
This approach avoids using Array.sort() and runs in linear time O(n)

## Unit Tests

- Unit tests are written using Jest and cover:

Normal merge behavior
Empty arrays
Duplicate values
Negative numbers
Descending collection_3

## Project Structure

src/merge.ts
tests/merge.test.ts
jest.config.js
tsconfig.json

## How to Run

- Install dependencies:

npm install

- Run unit tests:

npm test

## Notes

No built-in sort functions are used.
The solution focuses on clarity and correctness.
This project is intended for algorithm and unit testing practice.