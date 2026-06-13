import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMediaservicesAccountfiltersApi implements ICredentialType {
        name = 'N8nDevAzureMediaservicesAccountfiltersApi';

        displayName = 'Azure Mediaservices Accountfilters API';

        icon: Icon = { light: 'file:../nodes/AzureMediaservicesAccountfilters/azure-mediaservices-accountfilters.png', dark: 'file:../nodes/AzureMediaservicesAccountfilters/azure-mediaservices-accountfilters.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Mediaservices Accountfilters API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
