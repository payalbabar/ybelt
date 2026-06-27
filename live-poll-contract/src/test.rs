#![cfg(test)]

use super::*;
use soroban_sdk::{Env, Address};
use soroban_sdk::testutils::Address as _;

#[test]
fn test_voting() {
    let env = Env::default();
    env.mock_all_auths();
    let contract_id = env.register(PollContract, ());
    let client = PollContractClient::new(&env, &contract_id);

    let voter1 = Address::generate(&env);
    let voter2 = Address::generate(&env);

    client.vote(&0, &voter1);
    client.vote(&1, &voter2);

    let results = client.get_results();
    assert_eq!(results.get(0).unwrap(), 1);
    assert_eq!(results.get(1).unwrap(), 1);
}


