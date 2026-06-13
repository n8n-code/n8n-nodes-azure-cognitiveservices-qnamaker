import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureCognitiveservicesQnamakerApi implements ICredentialType {
        name = 'N8nDevAzureCognitiveservicesQnamakerApi';

        displayName = 'Azure Cognitiveservices Qnamaker API';

        icon: Icon = { light: 'file:../nodes/AzureCognitiveservicesQnamaker/azure-cognitiveservices-qnamaker.png', dark: 'file:../nodes/AzureCognitiveservicesQnamaker/azure-cognitiveservices-qnamaker.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Cognitiveservices Qnamaker API server',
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
