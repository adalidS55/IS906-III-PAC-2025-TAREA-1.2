import { Contact } from './Contact';

export class ContactList {
    private contactos: Contact[] = [];
    private siguienteId: number = 1;

    getContacts(): Contact[] {
        return this.contactos;
    }

    addContact(nombre: string, email: string, telefono: string): Contact {
        const nuevoContacto = new Contact(
            this.siguienteId++,
            nombre,
            email,
            telefono
        );
        this.contactos.push(nuevoContacto);
        return nuevoContacto;
    }

    deleteContact(id: number): boolean {
        const indice = this.contactos.findIndex(contacto => contacto.id === id);
        if (indice !== -1) {
            this.contactos.splice(indice, 1);
            return true;
        }
        return false;
    }

}