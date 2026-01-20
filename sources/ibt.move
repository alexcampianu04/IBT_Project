module ibt::ibt {
    use sui::coin::{Self, Coin};
    use sui::tx_context::{Self, TxContext};
    use sui::transfer;

    struct IBT has drop {}

    fun init(ctx: &mut TxContext) {
        let (treasury, metadata) = coin::create_currency<IBT>(
            IBT {},
            9,
            b"Interchain Bridge Token",
            b"IBT",
            b"IBT on Sui",
            option::none(),
            ctx
        );
        transfer::public_freeze_object(metadata);
        transfer::transfer(treasury, tx_context::sender(ctx));
    }

    public entry fun mint(
        treasury: &mut coin::TreasuryCap<IBT>,
        amount: u64,
        recipient: address,
        ctx: &mut TxContext
    ) {
        let coin = coin::mint(treasury, amount, ctx);
        transfer::transfer(coin, recipient);
    }

    public entry fun burn(
        coin: Coin<IBT>,
        ctx: &mut TxContext
    ) {
        coin::burn(coin);
    }
}
