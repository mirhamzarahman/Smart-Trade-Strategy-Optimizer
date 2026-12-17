/**
 * Smart Trade Strategy Optimizer
 *
 * Calculates the maximum achievable profit from historical
 * stock prices while respecting a maximum transaction limit.
 */

/**
 * Computes the maximum possible trading profit.
 *
 * @param {number} maxTransactions
 * @param {number[]} priceHistory
 * @returns {number}
 */
function calculateMaximumProfit(maxTransactions, priceHistory) {
    const totalDays = priceHistory.length;

    if (totalDays === 0) {
        return 0;
    }

    // Unlimited transaction optimization
    if (maxTransactions >= Math.floor(totalDays / 2)) {
        let totalProfit = 0;

        for (let day = 1; day < totalDays; day++) {
            if (priceHistory[day] > priceHistory[day - 1]) {
                totalProfit += priceHistory[day] - priceHistory[day - 1];
            }
        }

        return totalProfit;
    }

    // DP states
    const buyState = new Array(maxTransactions + 1).fill(-Infinity);
    const sellState = new Array(maxTransactions + 1).fill(0);

    for (const currentPrice of priceHistory) {
        for (let transaction = 1; transaction <= maxTransactions; transaction++) {

            // Best profit after buying
            buyState[transaction] = Math.max(
                buyState[transaction],
                sellState[transaction - 1] - currentPrice
            );

            // Best profit after selling
            sellState[transaction] = Math.max(
                sellState[transaction],
                buyState[transaction] + currentPrice
            );
        }
    }

    return sellState[maxTransactions];
}

// Example Usage

const maxTransactions = 2;
const stockPrices = [3, 2, 6, 5, 0, 3];

const maximumProfit = calculateMaximumProfit(
    maxTransactions,
    stockPrices
);

console.log("Maximum Profit:", maximumProfit);
