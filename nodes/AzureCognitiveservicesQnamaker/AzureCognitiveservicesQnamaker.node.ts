import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { alterationsDescription } from './resources/alterations';
import { knowledgebasesDescription } from './resources/knowledgebases';
import { defaultDescription } from './resources/default';

export class AzureCognitiveservicesQnamaker implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Cognitiveservices Qnamaker',
                name: 'N8nDevAzureCognitiveservicesQnamaker',
                icon: { light: 'file:./azure-cognitiveservices-qnamaker.png', dark: 'file:./azure-cognitiveservices-qnamaker.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'QnAMaker Service API',
                defaults: { name: 'Azure Cognitiveservices Qnamaker' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureCognitiveservicesQnamakerApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Alterations",
					"value": "Alterations",
					"description": ""
				},
				{
					"name": "Knowledgebases",
					"value": "Knowledgebases",
					"description": ""
				},
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...alterationsDescription,
		...knowledgebasesDescription,
		...defaultDescription
                ],
        };
}
