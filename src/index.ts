import { PubKey, VoterClient } from '@dorafactory/maci-sdk';

function genAccount(num: number) {
	const accountsPubkeys: PubKey[] = [];
	for (let i = 0; i < num; i++) {
		const account = new VoterClient({
			network: 'testnet',
		});
		console.log('account', i, 'generated');
		accountsPubkeys.push(account.getPubkey().toPoints());
	}
	return accountsPubkeys;
}

async function main() {
	const maxVoter = 625;
	const accounts = genAccount(maxVoter);

	const creator = new VoterClient({
		network: 'testnet',
	});

	const { deactivates, root, leaves, tree } = creator
		.getSigner()
		.genDeactivateRoot(accounts, 4);
	console.log(root);
}

main();
