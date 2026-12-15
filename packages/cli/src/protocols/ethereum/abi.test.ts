import immutable from 'immutable';
import { describe, expect, test } from 'vitest';
import ABI from './abi.js';

describe('Ethereum event signatures', () => {
  test.each([
    ['tuple', ''],
    ['tuple[]', '[]'],
    ['tuple[2]', '[2]'],
    ['tuple[][3]', '[][3]'],
  ])('places indexed before the entire %s parameter', (type, suffix) => {
    const abi = new ABI(
      'Contract',
      undefined,
      immutable.fromJS([
        {
          type: 'event',
          name: 'LendAsLimitOrder',
          inputs: [
            { type: 'uint256', indexed: true },
            {
              type,
              indexed: true,
              components: [{ type: 'uint256[]' }, { type: 'int256[]' }, { type: 'uint256[]' }],
            },
          ],
        },
      ]),
    );

    expect(abi.eventSignatures().toArray()).toEqual([
      `LendAsLimitOrder(indexed uint256,indexed (uint256[],int256[],uint256[])${suffix})`,
    ]);
  });
});
