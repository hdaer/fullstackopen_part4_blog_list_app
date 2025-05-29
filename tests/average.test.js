const { test, describe } = require('node:test')
const assert = require('node:assert')

const average = require('../utils/for_testing').average

describe('average', () => {
    test('of one value is the value itself', () => {
        assert.strictEqual(average([7]), 7)
    })

    test('of many is calculated right', () => {
        assert.strictEqual(average([1, 2, 3, 4, 5]), 3)
    })

    test('of empty array is zero', () => {
        assert.strictEqual(average([]), 0)
    })
})
