import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Device, Industry } from '../types/enums';

@Entity('contact')
export class ContactEntity {
	@PrimaryGeneratedColumn('increment')
	id: number;

	@Column({ name: 'country', type: 'varchar', nullable: false })
	country: string;

	@Column({ name: 'size', type: 'int', nullable: false })
	size: number;

	@Column({ name: 'company_country', type: 'varchar', nullable: false })
	companyCountry: string;

	@Column({ name: 'industry', type: 'varchar', nullable: false })
	industry: Industry;

	@Column({ name: 'company_name', type: 'varchar', nullable: false })
	companyName: string;

	@Column({ name: 'device', type: 'varchar', nullable: false })
	device: Device;

	@Column({ name: 'first_page', type: 'varchar' })
	firstPage?: string;

	@Column({ name: 'created_at', type: 'timestamp without time zone', default: () => 'CURRENT_TIMESTAMP', nullable: false })
	createdAt: number;
	
	@Column({ name: 'updated_at', type: 'timestamp without time zone', default: () => 'CURRENT_TIMESTAMP', nullable: false })
	updatedAt: number;
}