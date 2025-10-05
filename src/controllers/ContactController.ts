import { ContactView } from "../views/ContactView";
import { ContactList } from "../models/ContactList";

export class ContactController {
    
    constructor(
        private model: ContactList,
        private view: ContactView
    ) {}

    add(nombre: string, email: string, telefono: string): void {
        const nuevoContacto = this.model.addContact(nombre, email, telefono);
        this.view.displayMessage(`Contacto agregado: ${nuevoContacto.nombre}`);
    }

    remove(id: number): void {
        const eliminado = this.model.deleteContact(id);
        if (eliminado) {
            this.view.displayMessage(`Contacto con ID ${id} eliminado.`);
        } else {
            this.view.displayMessage(`Contacto con ID ${id} no encontrado.`);
        }
    }

    showContacts(): void {
        const contactos = this.model.getContacts();
        this.view.displayContact(contactos);
    }
}