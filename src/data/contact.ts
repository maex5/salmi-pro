export interface Contact {
  email: string;
  linkedin: {
    username: string;
    url: string;
  };
  github: {
    username: string;
    url: string;
  };
}

export const contact: Contact = {
  email: 'max.salmi@me.com',
  linkedin: {
    username: 'Max Salmi',
    url: 'https://www.linkedin.com/in/maxsalmi'
  },
  github: {
    username: 'maex5',
    url: 'https://github.com/maex5'
  }
};
