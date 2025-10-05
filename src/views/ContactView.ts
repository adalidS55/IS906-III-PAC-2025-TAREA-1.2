import { Contact } from '../models/Contact';

export class ContactView {

    displayContact(contactos: Contact[]): void {
        if (contactos.length === 0) {
            console.log('No hay contactos para mostrar.');
            return;
        }

        contactos.forEach(contacto => {
            console.log('---------------------------');
            console.log(`ID: ${contacto.id}`);
            console.log(`Nombre: ${contacto.nombre}`);
            console.log(`Email: ${contacto.email}`);
            console.log(`Teléfono: ${contacto.telefono}`);
            console.log('---------------------------');
        })
    }

    displayMessage(message: string): void {
        console.log("+---------------------------+");
        console.log(message);
        console.log("+---------------------------+");
    }
}