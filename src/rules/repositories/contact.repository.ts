import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ContactEntity } from "../entities/contact.entity";
import { ICreateContactInput } from "../types/interfaces";

@Injectable()
export class ContactRepository {
	
	constructor(
		@InjectRepository(ContactEntity) private contactRepository: Repository<ContactEntity>,
	) {}

	async createContact(entity: ICreateContactInput): Promise<number> {
		const now = Date.now();
		const res = await this.contactRepository.insert({
			...entity,
			createdAt: now,
			updatedAt: now,
		});

		return res.identifiers[0].id;
	}
}