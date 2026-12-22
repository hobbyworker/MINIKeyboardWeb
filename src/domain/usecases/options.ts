import type { KeyboardModel, KeyboardOptions } from "../options";
import type { KeyboardOptionsRepository } from "../ports";

/** Each keyboard's options. */
export class KeyboardOptionsUseCase {
    private readonly repository: KeyboardOptionsRepository;

    constructor(repository: KeyboardOptionsRepository) {
        this.repository = repository;
    }

    options(model: KeyboardModel): KeyboardOptions {
        return this.repository.options(model);
    }

    save(options: KeyboardOptions, model: KeyboardModel): void {
        this.repository.save(options, model);
    }
}
