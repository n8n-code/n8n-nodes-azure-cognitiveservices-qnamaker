import type { INodeProperties } from 'n8n-workflow';

export const knowledgebasesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Knowledgebases"
					]
				}
			},
			"options": [
				{
					"name": "Knowledgebase List All",
					"value": "Knowledgebase List All",
					"action": "Gets all knowledgebases for a user.",
					"description": "Gets all knowledgebases for a user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/knowledgebases"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /knowledgebases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Knowledgebases"
					],
					"operation": [
						"Knowledgebase List All"
					]
				}
			}
		},
];
